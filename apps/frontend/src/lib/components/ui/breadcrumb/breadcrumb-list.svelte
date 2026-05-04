<script lang="ts">
  import type { HTMLOlAttributes } from "svelte/elements"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLOlAttributes & {
    el?: HTMLOListElement
  }

  export let el: $$Props["el"] = undefined
  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<ol
  bind:this={el}
  class={cn("text-muted-foreground flex flex-wrap items-center gap-1.5 break-words text-sm sm:gap-2.5", class名称)}
  {...$$restProps}
>
  <slot />
</ol>
