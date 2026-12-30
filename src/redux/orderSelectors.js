import { createSelector } from '@reduxjs/toolkit';
import { FILE_FORMATS, PLATFORMS } from '@/config/orderCatalog';
import {
  BACKGROUND_STEP,
  CROP_STEP,
  PLATFORM_STEP,
  isStepHidden,
} from '@/components/newOrder/stepConfig';
import {
  getChosenExtras,
  getCostLines,
  getPhotoCost,
  getRoomCost,
  getRoomService,
} from '@/utils/order/orderPricing';
import { NO_ALIGNMENTS } from './features/orderSlice';

// Values calculated from the customer's choices. Names and prices come from
// src/config/orderCatalog.js, and the price rules are in orderPricing.js.

const NO_SERVICES = {};

export const selectOrder = (state) => state.order;

export const selectUpload = (state) => state.upload;

export const selectSelectedServices = ({ order }) =>
  order.servicesByType[order.photoType] || NO_SERVICES;

export const selectCostLines = createSelector(
  [selectOrder, selectSelectedServices],
  (order, selectedServices) =>
    getCostLines(order.photoType, selectedServices, getChosenExtras(order))
);

// price per photo for the chosen photo type
export const selectPhotoTotalCost = (state) =>
  getPhotoCost(selectCostLines(state), state.order.returnTime);

// the selected service that is charged per room, not per photo
export const selectRoomService = (state) =>
  getRoomService(state.order.photoType, selectSelectedServices(state));

export const selectStagingCost = (state) =>
  getRoomCost(selectRoomService(state), state.order.stagingRooms);

const selectedKeys = (options, selected) =>
  options.map(({ key }) => key).filter((key) => selected[key]);

// The `requirements` sent with the order. Some photo types skip the background,
// platform or crop step, so choices made before switching to them are not sent.
export const selectPhotoRequirements = createSelector(
  [selectOrder, selectSelectedServices, selectRoomService],
  (order, selectedServices, roomService) => {
    const { photoType, backgroundColor, customBackground } = order;
    return {
      formats: selectedKeys(FILE_FORMATS, order.formats),
      platforms: isStepHidden(photoType, PLATFORM_STEP)
        ? []
        : selectedKeys(PLATFORMS, order.platforms),
      background_color: isStepHidden(photoType, BACKGROUND_STEP)
        ? 'original'
        : backgroundColor === 'custom'
          ? customBackground
          : backgroundColor,
      alignments: isStepHidden(photoType, CROP_STEP)
        ? NO_ALIGNMENTS
        : order.alignments,
      additional: Object.keys(selectedServices).filter(
        (key) => selectedServices[key]
      ),
      staging_rooms: roomService ? Number(order.stagingRooms) : null,
    };
  }
);
