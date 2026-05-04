<script lang="ts">
  import * as Dialog from "$lib/components/ui/dialog"
  import { IMPORT_TABLE_MODAL, isModalOpen, toggleModal } from "$lib/store/modal.store"
  import 导入Table from "./import-table.svelte"
  import { LL } from "@undb/i18n/client"

  export let table名称s: string[]
</script>

<Dialog.Root
  open={$isModalOpen(IMPORT_TABLE_MODAL)}
  closeOnOutsideClick={false}
  closeOnEscape={false}
  onOpenChange={(open) => toggleModal(IMPORT_TABLE_MODAL)}
>
  <Dialog.Content class="max-w-5xl">
    <Dialog.Header class="text-lg font-medium text-gray-600">
      {$LL.table.import.importData()} - CSV / JSON / Excel
    </Dialog.Header>
    <导入Table {table名称s} />
  </Dialog.Content>
</Dialog.Root>
