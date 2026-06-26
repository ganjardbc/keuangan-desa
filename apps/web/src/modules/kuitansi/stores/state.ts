export function state() {
  return {
    waReceiptTemplate: '',
    pdfHeaderTemplate: '',
    loading: false,
    submitLoading: false,
    error: null as string | null,
    successMessage: null as string | null,
  }
}
