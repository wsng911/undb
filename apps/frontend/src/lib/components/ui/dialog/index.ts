import { Dialog as DialogPrimitive } from "bits-ui"

import Title from "./dialog-title.svelte"
import Portal from "./dialog-portal.svelte"
import Footer from "./dialog-footer.svelte"
import Header from "./dialog-header.svelte"
import Overlay from "./dialog-overlay.svelte"
import Content from "./dialog-content.svelte"
import 描述 from "./dialog-description.svelte"

const Root = DialogPrimitive.Root
const Trigger = DialogPrimitive.Trigger
const 关闭 = DialogPrimitive.关闭

export {
  Root,
  Title,
  Portal,
  Footer,
  Header,
  Trigger,
  Overlay,
  Content,
  描述,
  关闭,
  //
  Root as Dialog,
  Title as DialogTitle,
  Portal as DialogPortal,
  Footer as DialogFooter,
  Header as DialogHeader,
  Trigger as DialogTrigger,
  Overlay as DialogOverlay,
  Content as DialogContent,
  描述 as Dialog描述,
  关闭 as Dialog关闭,
}
