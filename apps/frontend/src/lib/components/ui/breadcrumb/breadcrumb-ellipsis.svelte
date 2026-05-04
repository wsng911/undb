<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements"
  import DotsHorizontal from "svelte-radix/DotsHorizontal.svelte"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLAttributes<HTMLSpanElement> & {
    el?: HTMLSpanElement
  }

  export let el: $$Props["el"] = undefined
  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<span
  bind:this={el}
  role="presentation"
  aria-hidden="true"
  class={cn("flex h-9 w-9 items-center justify-center", class名称)}
  {...$$restProps}
>
  <DotsHorizontal class="h-4 w-4 outline-none" tabindex="-1" />
  <span class="sr-only">More</span>
</span>
