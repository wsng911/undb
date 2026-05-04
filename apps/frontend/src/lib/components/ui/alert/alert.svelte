<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements"
  import { type Variant, alertVariants } from "./index.js"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLAttributes<HTMLDivElement> & {
    variant?: Variant
  }

  let class名称: $$Props["class"] = undefined
  export let variant: $$Props["variant"] = "default"
  export { class名称 as class }
</script>

<div class={cn(alertVariants({ variant }), class名称)} {...$$restProps} role="alert">
  <slot />
</div>
