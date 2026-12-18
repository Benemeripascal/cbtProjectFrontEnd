import Swal from "sweetalert2";
import "../../assets/css/Toast.css";

// const Toast = Swal.mixin({
//   toast: true,
//   position: "top-end",
//   showConfirmButton: false,
//   timer: 3500,
//   timerProgressBar: true,
//   background: "#111827",
//   color: "#f9fafb",
//   iconColor: "#a78bfa",
//   customClass: {
//     popup: "custom-toast",
//     title: "custom-toast-title",
//     timerProgressBar: "custom-toast-progress",
//   },
// });

// export const successToast = (title) =>
//   Toast.fire({
//     icon: "success",
//     title,
//   });

// export const errorToast = (title) =>
//   Toast.fire({
//     icon: "error",
//     title,
//   });

// export const warningToast = (title) =>
//   Toast.fire({
//     icon: "warning",
//     title,
//   });

// export const infoToast = (title) =>
//   Toast.fire({
//     icon: "info",
//     title,
//   });



const Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 3500,
  timerProgressBar: false,
  customClass: {
    popup: "custom-toast",
    title: "custom-toast-title",
    timerProgressBar: "custom-toast-progress",
  },
});

export const successToast = (title) =>
  Toast.fire({
    icon: "success",
    title,
    background: "#064e3b",
    color: "#d1fae5",
    iconColor: "#34d399",
  });

export const errorToast = (title) =>
  Toast.fire({
    icon: "error",
    title,
    background: "#7f1d1d",
    color: "#fee2e2",
    iconColor: "#f87171",
  });

export const warningToast = (title) =>
  Toast.fire({
    icon: "warning",
    title,
    background: "#78350f",
    color: "#fef3c7",
    iconColor: "#fbbf24",
  });

export const infoToast = (title) =>
  Toast.fire({
    icon: "info",
    title,
    background: "#1e3a8a",
    color: "#dbeafe",
    iconColor: "#60a5fa",
  });
