import { createSlice } from '@reduxjs/toolkit';
import { resetDashboard } from './resetDashboard';

// The photos and files of the new order.
const initialState = {
  // Photos added on the upload page. Each one holds its File, so a photo that
  // failed can be sent again (see serializableCheck in ../store.js).
  images: [],
  uploadedImageCount: 0,
  imageSource: null,
  // a link instead of uploaded photos
  fileUrl: null,
  imageQuantityFromUrl: 0,
  orderId: null,
  instructionSource: null,
  // Goes up when the customer leaves the dashboard. See ifSameVisit.
  visit: 0,
};

export const uploadSlice = createSlice({
  name: 'upload',
  initialState,
  reducers: {
    setImages: (state, action) => {
      state.images = action.payload;
    },
    // { name, loading, isUploaded }
    setImageStatus: (state, action) => {
      const { name, loading, isUploaded } = action.payload;
      state.images.forEach((image) => {
        if (image.file.name === name) {
          image.loading = loading;
          image.isUploaded = isUploaded;
        }
      });
    },
    // { orderId, imageSource, uploadedImageCount }
    setUploadResult: (state, action) => {
      state.orderId = action.payload.orderId;
      state.imageSource = action.payload.imageSource;
      state.uploadedImageCount = action.payload.uploadedImageCount;
    },
    // { orderId, fileUrl, imageQuantityFromUrl }
    setPhotoLink: (state, action) => {
      state.orderId = action.payload.orderId;
      state.fileUrl = action.payload.fileUrl;
      state.imageQuantityFromUrl = action.payload.imageQuantityFromUrl;
    },
    setInstructionSource: (state, action) => {
      state.instructionSource = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(resetDashboard, (state) => ({
      ...initialState,
      visit: state.visit + 1,
    }));
  },
});

export const {
  setImages,
  setImageStatus,
  setUploadResult,
  setPhotoLink,
  setInstructionSource,
} = uploadSlice.actions;

// Use this after waiting for the server. If the customer has left the dashboard
// in the meantime, the result is dropped, so it can't end up in their next order.
export const ifSameVisit = (visit, action) => (dispatch, getState) => {
  if (getState().upload.visit === visit) dispatch(action);
};

export default uploadSlice.reducer;
