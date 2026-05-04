<script lang="ts">
  import type { HTMLLiAttributes } from "svelte/elements"
  import ChevronRight from "svelte-radix/ChevronRight.svelte"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLLiAttributes & {
    el?: HTMLLIElement
  }

  export let el: $$Props["el"] = undefined
  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<li role="presentation" aria-hidden="true" class={cn("[&>svg]:size-3.5", class名称)} bind:this={el} {...$$restProps}>
  <slot>
    <ChevronRight tabindex="-1" />
  </slot>
</li>
