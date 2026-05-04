<script lang="ts">
  import { Command as CommandPrimitive } from "cmdk-sv"
  import { cn } from "$lib/utils.js"

  type $$Props = CommandPrimitive.ListProps
  let class名称: string | undefined | null = undefined
  export { class名称 as class }
</script>

<CommandPrimitive.List class={cn("max-h-[300px] overflow-y-auto overflow-x-hidden", class名称)} {...$$restProps}>
  <slot />
</CommandPrimitive.List>
