<script lang="ts">
  import { Avatar as AvatarPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = AvatarPrimitive.FallbackProps

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<AvatarPrimitive.Fallback
  class={cn("bg-muted flex h-full w-full items-center justify-center rounded-full", class名称)}
  {...$$restProps}
>
  <slot />
</AvatarPrimitive.Fallback>
