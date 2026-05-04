<script lang="ts">
  import { Command as CommandPrimitive } from "cmdk-sv"
  import { cn } from "$lib/utils.js"

  type $$Props = CommandPrimitive.SeparatorProps
  let class名称: string | undefined | null = undefined
  export { class名称 as class }
</script>

<CommandPrimitive.Separator class={cn("bg-border -mx-1 h-px", class名称)} {...$$restProps} />
