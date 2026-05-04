<script lang="ts">
  import type { HTMLTdAttributes } from "svelte/elements"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLTdAttributes

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<td
  class={cn("p-2 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", class名称)}
  {...$$restProps}
  on:click
  on:keydown
>
  <slot />
</td>
