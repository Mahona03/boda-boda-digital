/* eslint-disable react-refresh/only-export-components */
import { createContext, useEffect, useReducer } from "react";
import { apiFetch } from "../api";
import {
  riders as initialRiders,
  trips as initialTrips,
  currentUser,
  locationCoordinates,
} from "../data/mockData";

export const RideContext = createContext();

const initialState = {
  trips: initialTrips.map((trip) => ({ ...trip })),
  riders: initialRiders.map((rider) => ({ ...rider })),
  activeTripId: null,
  currentUser: currentUser,
  isLoading: true,
  error: null,
};

const rideReducer = (state, action) => {
  switch (action.type) {
    case "LOAD_SUCCESS": {
      return {
        ...state,
        trips: action.payload.trips,
        riders: action.payload.riders,
        currentUser: action.payload.currentUser,
        isLoading: false,
        error: null,
      };
    }
    case "LOAD_ERROR": {
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };
    }
    case "ADD_TRIP": {
      const newTrip = { ...action.payload, status: "pending" };
      const onlineRiders = state.riders.filter((r) => r.status === "online");
      const pickupCoords = locationCoordinates[newTrip.pickup];
      if (onlineRiders.length > 0 && !newTrip.rider) {
        const nearest = pickupCoords
          ? onlineRiders
              .map((rider) => {
                const riderCoords = locationCoordinates[rider.location];
                if (!riderCoords) return { rider, distance: Number.POSITIVE_INFINITY };
                const dx = pickupCoords[0] - riderCoords[0];
                const dy = pickupCoords[1] - riderCoords[1];
                return { rider, distance: dx * dx + dy * dy };
              })
              .sort((a, b) => a.distance - b.distance)[0]?.rider
          : onlineRiders[0];
        newTrip.rider = nearest?.name || null;
      }
      return {
        ...state,
        trips: [...state.trips, { ...newTrip, id: newTrip.id || Date.now() }],
        activeTripId: newTrip.id,
      };
    }
    case "REPLACE_TRIP": {
      const exists = state.trips.some((trip) => trip.id === action.payload.id);
      return {
        ...state,
        trips: exists
          ? state.trips.map((trip) =>
              trip.id === action.payload.id ? action.payload : trip
            )
          : [...state.trips, action.payload],
        activeTripId: action.payload.id,
      };
    }
    case "SET_ACTIVE_TRIP": {
      return {
        ...state,
        activeTripId: action.payload,
      };
    }
    case "SET_USER": {
      return {
        ...state,
        currentUser: action.payload,
      };
    }
    case "UPDATE_USER": {
      return {
        ...state,
        currentUser: {
          ...state.currentUser,
          ...action.payload,
        },
      };
    }
    case "REPLACE_DATA": {
      return {
        ...state,
        trips: action.payload.trips,
        riders: action.payload.riders,
        currentUser: action.payload.currentUser ?? state.currentUser,
      };
    }
    case "ACCEPT_TRIP": {
      const { tripId, riderId } = action.payload;
      const rider = state.riders.find((r) => r.id === riderId);
      const updatedTrips = state.trips.map((trip) =>
        trip.id === tripId
          ? { ...trip, status: "in_progress", rider: rider?.name || trip.rider }
          : trip
      );
      const updatedRiders = state.riders.map((riderItem) =>
        riderItem.id === riderId ? { ...riderItem, status: "on_trip" } : riderItem
      );
      return {
        ...state,
        trips: updatedTrips,
        riders: updatedRiders,
      };
    }
    case "COMPLETE_TRIP": {
      const { tripId, riderId } = action.payload;
      const updatedTrips = state.trips.map((trip) =>
        trip.id === tripId ? { ...trip, status: "completed" } : trip
      );
      const updatedRiders = state.riders.map((rider) =>
        rider.id === riderId ? { ...rider, status: "online" } : rider
      );
      return {
        ...state,
        trips: updatedTrips,
        riders: updatedRiders,
      };
    }
    default:
      return state;
  }
};

export const RideProvider = ({ children }) => {
  const [state, dispatch] = useReducer(rideReducer, initialState);

  useEffect(() => {
    let isMounted = true;

    apiFetch("/bootstrap")
      .then((data) => {
        if (isMounted) dispatch({ type: "LOAD_SUCCESS", payload: data });
      })
      .catch((error) => {
        if (isMounted) dispatch({ type: "LOAD_ERROR", payload: error.message });
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const addTrip = async (trip) => {
    try {
      const savedTrip = await apiFetch("/trips", {
        method: "POST",
        body: JSON.stringify(trip),
      });
      dispatch({ type: "REPLACE_TRIP", payload: savedTrip });
      return savedTrip;
    } catch (error) {
      dispatch({ type: "LOAD_ERROR", payload: error.message });
      const fallbackTrip = { ...trip, id: Date.now() };
      dispatch({ type: "ADD_TRIP", payload: fallbackTrip });
      return fallbackTrip;
    }
  };

  const setActiveTripId = (tripId) => {
    dispatch({ type: "SET_ACTIVE_TRIP", payload: tripId });
  };

  const registerUser = async (user) => {
    try {
      const savedUser = await apiFetch("/users", {
        method: "POST",
        body: JSON.stringify(user),
      });
      dispatch({ type: "SET_USER", payload: savedUser });
      return savedUser;
    } catch (error) {
      dispatch({ type: "LOAD_ERROR", payload: error.message });
      const fallbackUser = { ...user, id: Date.now() };
      dispatch({ type: "SET_USER", payload: fallbackUser });
      return fallbackUser;
    }
  };

  const signInWithGoogle = async () => {
    try {
      const user = await apiFetch("/auth/google", { method: "POST" });
      dispatch({ type: "SET_USER", payload: user });
      return user;
    } catch (error) {
      dispatch({ type: "LOAD_ERROR", payload: error.message });
      const fallbackUser = {
        id: Date.now(),
        name: "Google User",
        phone: "+255 700 000 000",
        defaultLocation: "Dodoma CBD",
        paymentMethods: [],
        provider: "google",
      };
      dispatch({ type: "SET_USER", payload: fallbackUser });
      return fallbackUser;
    }
  };

  const updateUser = async (userPatch) => {
    if (!state.currentUser?.id) return null;
    dispatch({ type: "UPDATE_USER", payload: userPatch });
    const savedUser = await apiFetch(`/users/${state.currentUser.id}`, {
      method: "PATCH",
      body: JSON.stringify({ ...state.currentUser, ...userPatch }),
    });
    dispatch({ type: "SET_USER", payload: savedUser });
    return savedUser;
  };

  const acceptTrip = async (tripId, riderId) => {
    dispatch({ type: "ACCEPT_TRIP", payload: { tripId, riderId } });
    const data = await apiFetch(`/trips/${tripId}/accept`, {
      method: "PATCH",
      body: JSON.stringify({ riderId }),
    });
    dispatch({ type: "REPLACE_DATA", payload: data });
  };

  const completeTrip = async (tripId, riderId) => {
    dispatch({ type: "COMPLETE_TRIP", payload: { tripId, riderId } });
    const data = await apiFetch(`/trips/${tripId}/complete`, {
      method: "PATCH",
      body: JSON.stringify({ riderId }),
    });
    dispatch({ type: "REPLACE_DATA", payload: data });
  };

  const value = {
    trips: state.trips,
    riders: state.riders,
    currentUser: state.currentUser,
    activeTripId: state.activeTripId,
    isLoading: state.isLoading,
    error: state.error,
    addTrip,
    setActiveTripId,
    registerUser,
    signInWithGoogle,
    updateUser,
    acceptTrip,
    completeTrip,
  };

  return <RideContext.Provider value={value}>{children}</RideContext.Provider>;
};



