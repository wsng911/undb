<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLAttributes<HTMLSpanElement> & {
    el?: HTMLSpanElement
  }

  export let el: $$Props["el"] = undefined
  export let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<span
  bind:this={el}
  role="link"
  aria-disabled="true"
  aria-current="page"
  class={cn("text-foreground font-normal", class名称)}
  {...$$restProps}
>
  <slot />
</span>
