<script lang="ts">
  import { Toggle as TogglePrimitive } from "bits-ui"
  import { type Size, type Variant, toggleVariants } from "./index.js"
  import { cn } from "$lib/utils.js"

  type $$Props = TogglePrimitive.Props & {
    variant?: Variant
    size?: Size
  }
  type $$Events = TogglePrimitive.Events

  let class名称: $$Props["class"] = undefined
  export let variant: $$Props["variant"] = "default"
  export let size: $$Props["size"] = "default"
  export let pressed: $$Props["pressed"] = undefined
  export { class名称 as class }
</script>

<TogglePrimitive.Root
  bind:pressed
  class={cn(toggleVariants({ variant, size, class名称 }))}
  {...$$restProps}
  on:click
  on:keydown
>
  <slot />
</TogglePrimitive.Root>
