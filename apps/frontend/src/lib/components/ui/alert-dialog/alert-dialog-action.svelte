<script lang="ts">
  import { AlertDialog as AlertDialogPrimitive } from "bits-ui"
  import { buttonVariants } from "$lib/components/ui/button/index.js"
  import { cn } from "$lib/utils.js"

  type $$Props = AlertDialogPrimitive.ActionProps
  type $$Events = AlertDialogPrimitive.ActionEvents

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<AlertDialogPrimitive.Action class={cn(buttonVariants(), class名称)} {...$$restProps} on:click on:keydown let:builder>
  <slot {builder} />
</AlertDialogPrimitive.Action>
