// lib/swal.ts
import Swal from "sweetalert2";

export const swalSuccess = (msg: string) =>
  Swal.fire("Success", msg, "success");

export const swalError = (msg: string) =>
  Swal.fire("Error", msg, "error");

export const swalConfirm = (msg: string) =>
  Swal.fire({
    title: "Are you sure?",
    text: msg,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes",
  });
