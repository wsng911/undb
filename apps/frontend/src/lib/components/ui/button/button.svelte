<script lang="ts">
  import { Button as ButtonPrimitive } from "bits-ui"
  import { type Events, type Props, buttonVariants } from "./index.js"
  import { cn } from "$lib/utils.js"

  type $$Props = Props
  type $$Events = Events

  let class名称: $$Props["class"] = undefined
  export let variant: $$Props["variant"] = "default"
  export let size: $$Props["size"] = "default"
  export let builders: $$Props["builders"] = []
  export { class名称 as class }
</script>

<ButtonPrimitive.Root
  {builders}
  class={cn(buttonVariants({ variant, size, class名称 }))}
  type="button"
  {...$$restProps}
  on:click
  on:keydown
>
  <slot />
</ButtonPrimitive.Root>
