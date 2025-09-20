import { LOADER_ACTION } from "../actionTypes/actionLoaderTypes";

const INITIAL_STATE = {
  loader: true,
};

export default function LoaderReducer(state = INITIAL_STATE, action) {
  switch (action.type) {
    case LOADER_ACTION:
      return {
        loader: action.payload,
      };
    default:
      return state;
  }
}
