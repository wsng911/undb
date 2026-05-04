<script lang="ts">
  import { AlertDialog as AlertDialogPrimitive } from "bits-ui"
  import { buttonVariants } from "$lib/components/ui/button/index.js"
  import { cn } from "$lib/utils.js"

  type $$Props = AlertDialogPrimitive.取消Props
  type $$Events = AlertDialogPrimitive.取消Events

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<AlertDialogPrimitive.取消
  class={cn(buttonVariants({ variant: "outline" }), "mt-2 sm:mt-0", class名称)}
  {...$$restProps}
  on:click
  on:keydown
  let:builder
>
  <slot {builder} />
</AlertDialogPrimitive.取消>
