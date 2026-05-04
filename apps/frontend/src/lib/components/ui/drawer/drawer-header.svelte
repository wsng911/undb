<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLAttributes<HTMLDivElement> & {
    el?: HTMLDivElement
  }
  export let el: $$Props["el"] = undefined
  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<div bind:this={el} class={cn("grid gap-1.5 p-4 text-center sm:text-left", class名称)} {...$$restProps}>
  <slot />
</div>
