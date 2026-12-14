export function requestEnquiry(vertical) {
  window.dispatchEvent(
    new CustomEvent('constellion:enquiry', { detail: { vertical } }),
  )
}
