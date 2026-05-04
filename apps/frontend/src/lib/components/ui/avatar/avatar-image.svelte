<script lang="ts">
  import { Avatar as AvatarPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = AvatarPrimitive.ImageProps

  let class名称: $$Props["class"] = undefined
  export let src: $$Props["src"] = undefined
  export let alt: $$Props["alt"] = undefined
  export { class名称 as class }
</script>

<AvatarPrimitive.Image {src} {alt} class={cn("aspect-square h-full w-full", class名称)} {...$$restProps} />
