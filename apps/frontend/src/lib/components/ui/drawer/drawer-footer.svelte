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

<div bind:this={el} class={cn("mt-auto flex flex-col gap-2 p-4", class名称)} {...$$restProps}>
  <slot />
</div>
