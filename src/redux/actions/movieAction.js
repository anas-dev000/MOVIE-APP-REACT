import { axiosInstance } from "../../AxiosInstance/axiosInstance";

export const getMovies =
  (searchQuery = "", page = 1) =>
  async (dispatch) => {
    try {
      const endpoint = searchQuery ? "search/movie" : "movie/popular";

      const params = { page };
      if (searchQuery) params.query = searchQuery;

      const res = await axiosInstance.get(endpoint, { params });


      dispatch({
        type: "GET_Movies",
        payload: res.data.results,
      });
    } catch (error) {
      console.error(
        "Error fetching movies:",
        error.response?.data || error.message
      );
    }
  };
