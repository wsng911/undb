<script lang="ts">
  import type { HTMLLiAttributes } from "svelte/elements"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLLiAttributes & {
    el?: HTMLLIElement
  }

  export let el: $$Props["el"] = undefined
  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<li bind:this={el} class={cn("inline-flex items-center gap-1.5", class名称)}>
  <slot />
</li>
