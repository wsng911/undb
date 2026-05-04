import { AlertDialog as AlertDialogPrimitive } from "bits-ui"

import Title from "./alert-dialog-title.svelte"
import Action from "./alert-dialog-action.svelte"
import 取消 from "./alert-dialog-cancel.svelte"
import Portal from "./alert-dialog-portal.svelte"
import Footer from "./alert-dialog-footer.svelte"
import Header from "./alert-dialog-header.svelte"
import Overlay from "./alert-dialog-overlay.svelte"
import Content from "./alert-dialog-content.svelte"
import 描述 from "./alert-dialog-description.svelte"

const Root = AlertDialogPrimitive.Root
const Trigger = AlertDialogPrimitive.Trigger

export {
  Root,
  Title,
  Action,
  取消,
  Portal,
  Footer,
  Header,
  Trigger,
  Overlay,
  Content,
  描述,
  //
  Root as AlertDialog,
  Title as AlertDialogTitle,
  Action as AlertDialogAction,
  取消 as AlertDialog取消,
  Portal as AlertDialogPortal,
  Footer as AlertDialogFooter,
  Header as AlertDialogHeader,
  Trigger as AlertDialogTrigger,
  Overlay as AlertDialogOverlay,
  Content as AlertDialogContent,
  描述 as AlertDialog描述,
}
