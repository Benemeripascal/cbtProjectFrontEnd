import Swal from "sweetalert2";
import "../../assets/css/Alert.css"

const darkAlert = Swal.mixin({
  theme: "dark",
  background: "#111827",
  color: "#f9fafb",
  width: "420px",
  padding: "28px",
  backdrop: "rgba(0, 0, 0, 0.75)",
  buttonsStyling: false,

  customClass: {
    popup: "quiz-alert-popup",
    title: "quiz-alert-title",
    htmlContainer: "quiz-alert-message",
    confirmButton: "quiz-alert-confirm",
    cancelButton: "quiz-alert-cancel",
  },

  showClass: {
    popup: "swal2-show",
  },
});

export const successAlert = (title, text) =>
  darkAlert.fire({
    icon: "success",
    title,
    text,
    confirmButtonText: "Continue",
    allowOutsideClick:false
  });

export const errorAlert = (title, text) =>
  darkAlert.fire({
    icon: "error",
    title,
    text,
    confirmButtonText: "Try Again",
    allowOutsideClick: false,
    allowEscapeKey:false
  });

export const confirmAlert = (title, text) =>
  darkAlert.fire({
    icon: "warning",
    title,
    text,
    showCancelButton: true,
    confirmButtonText: "Yes, continue",
    cancelButtonText: "Cancel",
  });

  export const infoAlert = (title, text) =>
  darkAlert.fire({
    icon: "info",
    title,
    text,
    confirmButtonText: "OK",
  allowOutsideClick: false,
  allowEscapeKey:false
  });
  export const LoadingAlert = (title, text) =>
  darkAlert.fire({
    icon: "info",
    title,
    text,
    confirmButtonText: "OK",
  allowOutsideClick: false,
  allowEscapeKey:false,
  didOpen: () => {
    Swal.showLoading();
  },
  willClose: () => {
    Swal.hideLoading();
  },
  });
