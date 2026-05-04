<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements"
  import { getEmblaContext } from "./context.js"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLAttributes<HTMLDivElement>
  let class名称: string | undefined | null = undefined
  export { class名称 as class }

  const { orientation } = getEmblaContext("<Carousel.Item/>")
</script>

<div
  role="group"
  aria-roledescription="slide"
  class={cn("min-w-0 shrink-0 grow-0 basis-full", $orientation === "horizontal" ? "pl-4" : "pt-4", class名称)}
  data-embla-slide=""
  {...$$restProps}
>
  <slot />
</div>
