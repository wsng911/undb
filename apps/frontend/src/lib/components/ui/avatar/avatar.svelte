<script lang="ts">
  import { Avatar as AvatarPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = AvatarPrimitive.Props

  let class名称: $$Props["class"] = undefined
  export let delayMs: $$Props["delayMs"] = undefined
  export { class名称 as class }
</script>

<AvatarPrimitive.Root
  {delayMs}
  class={cn("relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full", class名称)}
  {...$$restProps}
>
  <slot />
</AvatarPrimitive.Root>
