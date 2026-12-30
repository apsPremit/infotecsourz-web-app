import { createSlice } from '@reduxjs/toolkit';
import { resetDashboard } from './resetDashboard';

// Nothing chosen on the crop step.
export const NO_ALIGNMENTS = {
  marginOverall: null,
  marginLeft: null,
  marginRight: null,
  marginTop: null,
  marginBottom: null,
  ratio: null,
  horizontalAlignment: null,
  verticalAlignment: null,
};

// What the customer chose for a new order. Prices and the order data are
// calculated from it in ../orderSelectors.js. Uploaded photos are kept in
// ./uploadSlice.js.
const initialState = {
  currentSlide: 1,
  photoType: null,
  orderName: '',
  formats: {}, // { jpeg: true, ... }
  backgroundColor: '',
  customBackground: '',
  platforms: {}, // { amazon: true, ... }
  alignments: NO_ALIGNMENTS,
  openOptions: {
    isOpenCrop: true,
    isOpenMargin: false,
    isOriginalAspect: false,
    isOpenCustomMargin: false,
  },
  // Kept per photo type, so switching type and back keeps the choices.
  servicesByType: {},
  // Virtual staging is charged per room. '' while the customer is typing.
  stagingRooms: 1,
  returnTime: 0,
  productDetailsDescription: null,
};

export const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    setCurrentSlide: (state, action) => {
      state.currentSlide = action.payload;
    },
    setPhotoType: (state, action) => {
      state.photoType = action.payload;
    },
    setOrderName: (state, action) => {
      state.orderName = action.payload;
    },
    toggleFormat: (state, action) => {
      state.formats[action.payload] = !state.formats[action.payload];
    },
    setBackgroundColor: (state, action) => {
      state.backgroundColor = action.payload;
      if (action.payload !== 'custom') state.customBackground = null;
    },
    setCustomBackground: (state, action) => {
      state.customBackground = action.payload;
    },
    togglePlatform: (state, action) => {
      state.platforms[action.payload] = !state.platforms[action.payload];
    },
    // switches between the Crop and Margin tabs
    toggleCropTab: ({ openOptions }) => {
      openOptions.isOpenMargin = openOptions.isOpenCrop;
      openOptions.isOpenCrop = !openOptions.isOpenCrop;
    },
    // choosing a ratio turns "keep original" off; choosing it again clears it
    toggleRatio: ({ openOptions, alignments }, action) => {
      openOptions.isOriginalAspect = false;
      alignments.ratio =
        alignments.ratio === action.payload ? null : action.payload;
    },
    // the original shape has no ratio or position
    toggleOriginalAspect: ({ openOptions, alignments }) => {
      openOptions.isOriginalAspect = !openOptions.isOriginalAspect;
      if (openOptions.isOriginalAspect) {
        alignments.ratio = null;
        alignments.horizontalAlignment = null;
        alignments.verticalAlignment = null;
      }
    },
    // the overall margin and the custom margins are never used together
    toggleCustomMargin: ({ openOptions, alignments }) => {
      openOptions.isOpenCustomMargin = !openOptions.isOpenCustomMargin;
      alignments.marginOverall = null;
      alignments.marginTop = null;
      alignments.marginBottom = null;
      alignments.marginLeft = null;
      alignments.marginRight = null;
    },
    // a position or margin: { name: 'marginTop', value: '5' }
    setAlignment: (state, action) => {
      const { name, value } = action.payload;
      state.alignments[name] = value;
    },
    toggleService: (state, action) => {
      const services = (state.servicesByType[state.photoType] ??= {});
      services[action.payload] = !services[action.payload];
    },
    setStagingRooms: (state, action) => {
      state.stagingRooms = action.payload;
    },
    setReturnTime: (state, action) => {
      state.returnTime = action.payload;
    },
    setProductDetailsDescription: (state, action) => {
      state.productDetailsDescription = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(resetDashboard, () => initialState);
  },
});

export const {
  setCurrentSlide,
  setPhotoType,
  setOrderName,
  toggleFormat,
  setBackgroundColor,
  setCustomBackground,
  togglePlatform,
  toggleCropTab,
  toggleRatio,
  toggleOriginalAspect,
  toggleCustomMargin,
  setAlignment,
  toggleService,
  setStagingRooms,
  setReturnTime,
  setProductDetailsDescription,
} = orderSlice.actions;

export default orderSlice.reducer;
