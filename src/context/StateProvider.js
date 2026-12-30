'use client';
import { useSession } from 'next-auth/react';
import { createContext, useEffect, useState } from 'react';
import { useAuth } from './AuthProvider';
import config from '@/config';
import {
  BACKGROUND_STEP,
  CROP_STEP,
  PLATFORM_STEP,
  isStepHidden,
} from '@/components/newOrder/stepConfig';
import {
  getCostLines,
  getPhotoCost,
  getRoomCost,
  getRoomService,
} from '@/utils/order/orderPricing';

// Nothing chosen on the crop step.
const NO_ALIGNMENTS = {
  marginOverall: null,
  marginLeft: null,
  marginRight: null,
  marginTop: null,
  marginBottom: null,
  ratio: null,
  horizontalAlignment: null,
  verticalAlignment: null,
};

export const StateContext = createContext(null);

const StateProvider = ({ children }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(1);
  const [photoType, setPhotoType] = useState(null);
  const [isTermsAgreed, setIsTermsAgreed] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState({});
  // fileName
  const [orderName, setOrderName] = useState('');
  // background
  const [backgroundColor, setBackgroundColor] = useState('');
  const [customBackground, setCustomBackground] = useState(
    backgroundColor === 'custom' ? backgroundColor : ''
  );

  //    *******************set file format **************************************************
  const [formats, setFormats] = useState({
    jpeg: false,
    png: false,
    tiff: false,
    psd: false,
  });
  //    *******************set file format **************************************************
  const [platforms, setPlatforms] = useState({
    amazon: false,
    shopify: false,
    bigcommerce: false,
    ebay: false,
    etcy: false,
    woocommerce: false,
    others: false,
  });

  //    *******************set alignments **************************************************
  const [alignments, setAlignments] = useState(NO_ALIGNMENTS);

  //    *******************set services **************************************************
  // Kept per photo type, so switching type and back keeps the choices.
  const [servicesByType, setServicesByType] = useState({});
  const selectedServices = servicesByType[photoType] || {};
  const toggleService = (key) =>
    setServicesByType((prevState) => ({
      ...prevState,
      [photoType]: {
        ...prevState[photoType],
        [key]: !prevState[photoType]?.[key],
      },
    }));
  // Virtual staging is charged per room. '' while the customer is typing.
  const [stagingRooms, setStagingRooms] = useState(1);

  //    *******************set options **************************************************
  const [openOptions, setOpenOptions] = useState({
    isOpenColor:
      backgroundColor === 'custom' || backgroundColor.startsWith('#')
        ? true
        : false,
    isOpenCrop: true,
    isOpenMargin: false,
    isOriginalAspect: false,
    isOpenCustomMargin: false,
  });

  // function for changing a single value of state
  const handleSingleValueChange = (setState, property, value) => {
    setState((prevState) => ({
      ...prevState,
      [property]: value,
    }));
  };

  const [perPhotoCost, setPerPhotoCost] = useState(0);
  const [returnTime, setReturnTime] = useState(0);

  //    if background color is original then set custom background to ''
  useEffect(() => {
    if (
      backgroundColor === 'white' ||
      backgroundColor == 'transparent' ||
      backgroundColor == 'original'
    ) {
      setCustomBackground(null);
    }
  }, [backgroundColor]);

  //   set aspect ratio, horizontal alignment and vertical alignment null  when has original aspect
  useEffect(() => {
    if (openOptions.isOriginalAspect) {
      setAlignments((prevState) => ({
        ...prevState,
        ratio: null,
        horizontalAlignment: null,
        verticalAlignment: null,
      }));
    }
  }, [openOptions]);

  //    when has custom margin then set overall margin ''
  // is open custom margin in not open then marginTop, marginBottom, marginLeft, marginRight will be 0
  useEffect(() => {
    if (openOptions.isOpenCustomMargin) {
      setAlignments((prevState) => ({
        ...prevState,
        marginOverall: null,
      }));
    } else {
      setAlignments((prevState) => ({
        ...prevState,
        marginTop: null,
        marginBottom: null,
        marginLeft: null,
        marginRight: null,
      }));
    }
  }, [openOptions]);

  // ****************************************************************************************
  // **********************cost calculation ***********************************************
  // **************************************************************************************

  // Names and prices come from src/config/orderCatalog.js.
  const chosenExtras = {
    fileName: Boolean(orderName),
    psd: formats.psd,
    resizing: Object.values(alignments).some((value) => !!value),
    background: Boolean(
      customBackground ||
      backgroundColor === 'white' ||
      backgroundColor === 'transparent'
    ),
  };
  const costLines = getCostLines(photoType, selectedServices, chosenExtras);
  // price per photo for the chosen photo type
  const photoTotalCost = getPhotoCost(costLines, returnTime);
  // the selected service that is charged per room, not per photo
  const roomService = getRoomService(photoType, selectedServices);
  const stagingCost = getRoomCost(roomService, stagingRooms);

  useEffect(() => {
    setPerPhotoCost(
      userData?.subscription?.plan_type !== 'pay-as-go' ? 0 : photoTotalCost
    );
  }, [photoType, photoTotalCost, selectedPackage]);

  // *******************************************************************************************
  //******************************************** */ process requirements***************************
  // ***********************************************************************************************
  const selectedFormats = Object.keys(formats).filter((key) => formats[key]);
  const selectedPlatforms = Object.keys(platforms).filter(
    (key) => platforms[key]
  );
  const selectedBackground =
    backgroundColor === 'custom' ? customBackground : backgroundColor;
  const selectedAlignments = Object.entries(alignments).reduce(
    (accumulator, [key, value]) => {
      if (value !== null) {
        accumulator[key] = value;
      }
      return accumulator;
    },
    {}
  );
  const additionalReq = Object.keys(selectedServices).filter(
    (key) => selectedServices[key]
  );

  // Some photo types skip the background, platform or crop step, so choices
  // made before switching to them are not sent.
  const photoRequirements = {
    formats: [...selectedFormats],
    platforms: isStepHidden(photoType, PLATFORM_STEP)
      ? []
      : [...selectedPlatforms],
    background_color: isStepHidden(photoType, BACKGROUND_STEP)
      ? 'original'
      : selectedBackground,
    alignments: isStepHidden(photoType, CROP_STEP) ? NO_ALIGNMENTS : alignments,
    additional: additionalReq,
    staging_rooms: roomService ? Number(stagingRooms) : null,
  };

  // file upload states
  const [uploadedImages, setUploadedImages] = useState([]);
  const [images, setImages] = useState([]);
  const [uploadedImageCount, setUploadedImageCount] = useState(0);
  const [totalFileSize, setTotalFileSize] = useState(0);
  const [orderId, setOrderId] = useState(null);
  const [fileUrl, setFileUrl] = useState(null);
  const [imageSource, setImageSource] = useState(null);
  const [instructionSource, setInstructionSource] = useState(null);
  const [imageQuantityFromUrl, setImageQuantityFromUrl] = useState(0);

  // specifications page state
  const [productDetailsDescription, setProductDetailsDescription] =
    useState(null);
  const [hasInstructions, setHasInstructions] = useState(false);

  const { userData } = useAuth();
  const [updatedCredit, setUpdatedCredit] = useState(0);

  useEffect(() => {
    const newUpdatedCredit =
      userData?.subscription?.remaining_credit +
      (selectedPackage.photos ? selectedPackage?.photos : 0);
    setUpdatedCredit(newUpdatedCredit);
  }, []);

  // billing page states
  const [billingMessage, setBillingMessage] = useState(null);
  const [taxRate, setTaxRate] = useState(config.tax_rate);
  const [photoUrl, setPhotoUrl] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [orderDetails, setOrderDetails] = useState(null);
  const [isShowPricingModal, setShowPricingModal] = useState(false);

  const states = {
    isSidebarOpen,
    setSidebarOpen,
    currentSlide,
    setCurrentSlide,
    photoType,
    setPhotoType,
    orderName,
    setOrderName,
    formats,
    platforms,
    setPlatforms,
    setFormats,
    handleSingleValueChange,
    backgroundColor,
    setBackgroundColor,
    openOptions,
    setOpenOptions,
    customBackground,
    setCustomBackground,
    alignments,
    setAlignments,
    selectedServices,
    toggleService,
    stagingRooms,
    setStagingRooms,
    roomService,
    stagingCost,
    photoTotalCost,
    photoRequirements,
    // package
    selectedPackage,
    setSelectedPackage,
    uploadedImageCount,
    costLines,
    setUploadedImageCount,
    images,
    setImages,
    uploadedImages,
    setUploadedImages,
    totalFileSize,
    setTotalFileSize,
    orderId,
    setOrderId,
    imageSource,
    setImageSource,
    instructionSource,
    setInstructionSource,
    fileUrl,
    setFileUrl,
    productDetailsDescription,
    setProductDetailsDescription,
    billingMessage,
    setBillingMessage,
    imageQuantityFromUrl,
    setImageQuantityFromUrl,
    taxRate,
    setTaxRate,
    returnTime,
    setReturnTime,
    perPhotoCost,
    setPerPhotoCost,
    hasInstructions,
    setHasInstructions,
    updatedCredit,
    photoUrl,
    setPhotoUrl,
    paymentMethod,
    setPaymentMethod,
    orderDetails,
    setOrderDetails,
    isShowPricingModal,
    setShowPricingModal,
    isTermsAgreed,
    setIsTermsAgreed,
  };

  return (
    <StateContext.Provider value={states}>{children}</StateContext.Provider>
  );
};

export default StateProvider;
