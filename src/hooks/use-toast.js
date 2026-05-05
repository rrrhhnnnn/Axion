import * as React from "react"

const TOAST_LIMIT = 1
const TOAST_REMOVE_DELAY = 1000000

const actionTypes = {
  ADD_TOAST: "ADD_TOAST",
  UPDATE_TOAST: "UPDATE_TOAST",
  DISMISS_TOAST: "DISMISS_TOAST",
  REMOVE_TOAST: "REMOVE_TOAST",
}

let count = 0
function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER
  return count.toString()
}

export function useToast() {
  const [state, setState] = React.useState({ toasts: [] })

  const toast = React.useCallback(({ ...props }) => {
    const id = genId()
    setState((state) => ({
      ...state,
      toasts: [{ ...props, id, open: true }, ...state.toasts].slice(0, TOAST_LIMIT),
    }))
  }, [])

  return {
    toast,
    toasts: state.toasts,
  }
}