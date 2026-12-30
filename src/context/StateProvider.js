'use client';
import { useSession } from 'next-auth/react';
import { createContext, useEffect, useState } from 'react';
import { useAuth } from './AuthProvider';
import config from '@/config';
import {
  BACKGROUND_STEP,
  PLATFORM_STEP,
  isStepHidden,
} from '@/components/newOrder/stepConfig';
import { CAR_LABELS, CAR_PRICES } from '@/utils/functions/carServices';
import {
  REAL_ESTATE_LABELS,
  REAL_ESTATE_PRICES,
  VIRTUAL_STAGING,
} from '@/utils/functions/realEstateServices';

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
  const [alignments, setAlignments] = useState({
    marginOverall: null,
    marginLeft: null,
    marginRight: null,
    marginTop: null,
    marginBottom: null,
    ratio: null,
    horizontalAlignment: null,
    verticalAlignment: null,
  });

  //    *******************set final specs alignments **************************************************
  const [productFinalSpecs, setProductFinalSpecs] = useState({
    naturalShadow: false,
    reflectionShadow: false,
    masking: false,
    basicClipping: false,
    multipleClipping: false,
    colorCorrection: false,
    ghostMannequin: false,
    productRetouching: false,
    colorVariant: false,
  });

  //    *******************set model final specs alignments **************************************************
  const [modelFinalSpecs, setModelFinalSpecs] = useState({
    noiseRemove: false,
    clipping: false,
    masking: false,
    colorCorrection: false,
    pimplesRemove: false,
    wrinklesRemove: false,
    teethRetouching: false,
    hairFixing: false,
    beautyMakeup: false,
    redEyeFixing: false,
    clothFixing: false,
    bodyShaping: false,
  });

  //    *******************set real estate services **************************************************
  const [realEstateSpecs, setRealEstateSpecs] = useState({});
  // Virtual staging is charged per room. '' while the customer is typing.
  const [stagingRooms, setStagingRooms] = useState(1);

  //    *******************set car services **************************************************
  const [carSpecs, setCarSpecs] = useState({});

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

  //  ******************************model costs list**************************

  const modelCostOptions = {
    fileName: 0.45,
    fileFormat: 0.5,
    resizing: 0.25,
    background: 0.25,
    masking: 0.5,
    clipping: 0.39,
    pimplesRemove: 0.3,
    wrinklesRemove: 0.4,
    teethRetouching: 0.25,
    hairFixing: 0.4,
    beautyMakeup: 0.8,
    redEyeFixing: 0.4,
    clothFixing: 0.3,
    bodyShaping: 0.4,
  };

  // *****************************product cost list ******************************

  const productCostOptions = {
    fileName: 0.3,
    fileFormat: 0.5,
    resizing: 0.2,
    background: 0.25,
    masking: 0.3,
    clipping: 0.29,
    shadow: 0.4,
    reflection: 0.5,
    ghostMannequin: 0.45,
    colorCorrection: 0.29,
    colorVariant: 0.5,
    productRetouching: 0.6,
  };

  // ***************************product cost object ************************
  const isResizing = Object.values(alignments).some((value) => !!value);
  const productCostObj = {
    fileName: orderName || false,
    fileFormat: formats.psd,
    resizing: isResizing,
    background:
      customBackground ||
      backgroundColor === 'white' ||
      backgroundColor === 'transparent' ||
      false,
    masking: productFinalSpecs.masking || false,
    clipping:
      productFinalSpecs.basicClipping ||
      productFinalSpecs?.multipleClipping ||
      false,
    shadow: productFinalSpecs.naturalShadow || false,
    reflection: productFinalSpecs.reflectionShadow || false,
    ghostMannequin: productFinalSpecs.ghostMannequin || false,
    colorCorrection: productFinalSpecs.colorCorrection || false,
    colorVariant: productFinalSpecs.colorVariant || false,
    productRetouching: productFinalSpecs.productRetouching || false,
  };

  //************************ */ model cost obj ************************************
  const modelCostObj = {
    fileName: orderName || false,
    fileFormat: formats.psd || false,
    resizing: isResizing,
    background:
      customBackground ||
      backgroundColor === 'white' ||
      backgroundColor === 'transparent' ||
      false,
    masking: modelFinalSpecs.masking || false,
    clipping: modelFinalSpecs.clipping || false,
    pimplesRemove: modelFinalSpecs.pimplesRemove || false,
    wrinklesRemove: modelFinalSpecs.wrinklesRemove || false,
    teethRetouching: modelFinalSpecs.teethRetouching || false,
    hairFixing: modelFinalSpecs.hairFixing,
    beautyMakeup: modelFinalSpecs.beautyMakeup,
    redEyeFixing: modelFinalSpecs.redEyeFixing,
    clothFixing: modelFinalSpecs.clothFixing,
    bodyShaping: modelFinalSpecs.bodyShaping,
  };

  //************************ */ real estate costs ************************************
  // The general extras cost the same as for product photos. Background is not
  // asked for, and virtual staging is charged per room, not per photo.
  const isRealEstate = photoType === 'real_estate';
  const realEstateCostOptions = {
    fileName: productCostOptions.fileName,
    fileFormat: productCostOptions.fileFormat,
    resizing: productCostOptions.resizing,
    ...REAL_ESTATE_PRICES,
  };
  const realEstateCostObj = {
    fileName: orderName || false,
    fileFormat: formats.psd,
    resizing: isResizing,
    ...realEstateSpecs,
    [VIRTUAL_STAGING]: false,
  };
  const hasStaging = isRealEstate && Boolean(realEstateSpecs[VIRTUAL_STAGING]);
  const stagingCost = hasStaging
    ? Number(stagingRooms) * REAL_ESTATE_PRICES[VIRTUAL_STAGING]
    : 0;

  //************************ */ car costs ************************************
  // The general extras, background included, cost the same as for product photos.
  const carCostOptions = {
    fileName: productCostOptions.fileName,
    fileFormat: productCostOptions.fileFormat,
    resizing: productCostOptions.resizing,
    background: productCostOptions.background,
    ...CAR_PRICES,
  };
  const carCostObj = {
    fileName: orderName || false,
    fileFormat: formats.psd,
    resizing: isResizing,
    background: productCostObj.background,
    ...carSpecs,
  };

  // What the chosen photo type costs, and the services picked for it.
  const pricingByType = {
    product: {
      costObj: productCostObj,
      costOptions: productCostOptions,
      specs: productFinalSpecs,
    },
    model: {
      costObj: modelCostObj,
      costOptions: modelCostOptions,
      specs: modelFinalSpecs,
    },
    real_estate: {
      costObj: realEstateCostObj,
      costOptions: realEstateCostOptions,
      specs: realEstateSpecs,
    },
    car: { costObj: carCostObj, costOptions: carCostOptions, specs: carSpecs },
  };
  const {
    costObj,
    costOptions,
    specs: finalSpecs,
  } = pricingByType[photoType] || pricingByType.product;
  // price property of return time
  const returnTimeCostObj = {
    0: 0,
    12: 1,
    24: 0.8,
    48: 0.5,
    72: 0,
  };

  // *******************************calculate total cost *******************************

  const costCalculator = (costObj, costOptions) => {
    let totalCost = 0;
    for (let key in costObj) {
      if (costObj[key]) {
        const cost = costOptions[key];
        totalCost = totalCost + cost;
      }
    }
    const returnCost = returnTimeCostObj[returnTime];
    totalCost = totalCost + returnCost;
    return parseFloat(totalCost.toFixed(3));
  };
  // price per photo for the chosen photo type
  const photoTotalCost = costCalculator(costObj, costOptions);

  // ***************************cost breakdown (order summary)***************************
  const COST_LABELS = {
    fileName: 'File naming',
    fileFormat: 'PSD file',
    resizing: 'Resizing & alignment',
    background: 'Background change',
    masking: 'Masking',
    clipping: 'Clipping path',
    shadow: 'Natural shadow',
    reflection: 'Reflection shadow',
    ghostMannequin: 'Ghost mannequin',
    colorCorrection: 'Color correction',
    colorVariant: 'Color variant',
    productRetouching: 'Product retouching',
    pimplesRemove: 'Pimples & blemishes',
    wrinklesRemove: 'Wrinkles remove',
    teethRetouching: 'Teeth retouching',
    hairFixing: 'Hair fixing',
    beautyMakeup: 'Beauty makeup retouching',
    redEyeFixing: 'Eye retouching',
    clothFixing: 'Cloth & shoe fixing',
    bodyShaping: 'Body shaping',
    ...REAL_ESTATE_LABELS,
    ...CAR_LABELS,
  };
  const buildCostLines = (costObj, costOptions) =>
    Object.keys(costObj)
      .filter((key) => costObj[key])
      .map((key) => ({
        key,
        label: COST_LABELS[key] || key,
        price: costOptions[key],
      }));
  const costLines = photoType ? buildCostLines(costObj, costOptions) : [];

  useEffect(() => {
    setPerPhotoCost(
      userData?.subscription?.plan_type !== 'pay-as-go' ? 0 : photoTotalCost
    );
  }, [photoType, photoTotalCost, selectedPackage]);

  // setPerPhotoCost(photoType === 'product' ? productTotalCost : modelTotalCost)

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
  const additionalReq = Object.keys(finalSpecs).filter(
    (property) => finalSpecs[property] === true
  );

  // Some photo types skip the background or platform step, so choices made
  // before switching to them are not sent.
  const photoRequirements = {
    formats: [...selectedFormats],
    platforms: isStepHidden(photoType, PLATFORM_STEP)
      ? []
      : [...selectedPlatforms],
    background_color: isStepHidden(photoType, BACKGROUND_STEP)
      ? 'original'
      : selectedBackground,
    alignments,
    additional: additionalReq,
    staging_rooms: hasStaging ? Number(stagingRooms) : null,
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
    productFinalSpecs,
    setProductFinalSpecs,
    modelFinalSpecs,
    setModelFinalSpecs,
    finalSpecs,
    carSpecs,
    setCarSpecs,
    realEstateSpecs,
    setRealEstateSpecs,
    stagingRooms,
    setStagingRooms,
    hasStaging,
    stagingCost,
    photoTotalCost,
    photoRequirements,
    // package
    selectedPackage,
    setSelectedPackage,
    uploadedImageCount,
    costLines,
    costOptions,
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
