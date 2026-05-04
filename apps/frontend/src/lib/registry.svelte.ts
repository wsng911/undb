import { ISpaceMemberService, SPACE_MEMBER_SERVICE } from "@undb/authz"
import {
  添加DashboardWidgetCommandHandler,
  Bulk删除记录CommandHandler,
  BulkDuplicate记录CommandHandler,
  BulkUpdate记录CommandHandler,
  创建BaseCommandHandler,
  创建FromTemplateCommandHandler,
  创建RecordCommandHandler,
  创建记录CommandHandler,
  创建TableCommandHandler,
  创建TableFieldCommandHandler,
  创建TableViewCommandHandler,
  创建ViewWidgetCommandHandler,
  删除BaseCommandHandler,
  删除TableCommandHandler,
  删除TableFieldCommandHandler,
  删除ViewCommandHandler,
  DuplicateTableFieldCommandHandler,
  DuplicateViewCommandHandler,
  SetViewColorCommandHandler,
  SetView字段CommandHandler,
  SetViewFilterCommandHandler,
  SetViewOptionCommandHandler,
  SetView排序CommandHandler,
  UpdateRecordCommandHandler,
  UpdateTableFieldCommandHandler,
  UpdateViewCommandHandler,
} from "@undb/command-handlers"
import { CONTEXT_TOKEN, IContext } from "@undb/context"
import { CommandBus, QueryBus } from "@undb/cqrs"
import { DataService, registerDataService, TRPC_CLIENT } from "@undb/data-service"
import { container } from "@undb/di"
import { DB_PROVIDER } from "@undb/persistence/client"
import {
  GetAggregatesQueryHandler,
  GetBaseQueryHandler,
  GetBasesQueryHandler,
  GetDashboardByIdQueryHandler,
  GetDashboardsQueryHandler,
  GetRecordByIdQueryHandler,
  Get记录QueryHandler,
  GetTableQueryHandler,
  Get数据表QueryHandler,
  GetTemplatesQueryHandler,
} from "@undb/query-handlers"
import { trpc } from "./trpc/client"

const commandHandlers = [
  添加DashboardWidgetCommandHandler,
  BulkDuplicate记录CommandHandler,
  Bulk删除记录CommandHandler,
  BulkUpdate记录CommandHandler,
  创建FromTemplateCommandHandler,
  创建RecordCommandHandler,
  删除BaseCommandHandler,
  创建BaseCommandHandler,
  UpdateRecordCommandHandler,
  删除TableCommandHandler,
  DuplicateViewCommandHandler,
  删除ViewCommandHandler,
  SetViewFilterCommandHandler,
  SetViewColorCommandHandler,
  SetView字段CommandHandler,
  SetView排序CommandHandler,
  删除TableFieldCommandHandler,
  创建TableFieldCommandHandler,
  UpdateTableFieldCommandHandler,
  DuplicateTableFieldCommandHandler,
  创建TableViewCommandHandler,
  UpdateViewCommandHandler,
  SetViewOptionCommandHandler,
  创建TableCommandHandler,
  创建记录CommandHandler,
  创建ViewWidgetCommandHandler,
]

const queryHandlers = [
  Get数据表QueryHandler,
  Get记录QueryHandler,
  GetRecordByIdQueryHandler,
  GetTableQueryHandler,
  GetAggregatesQueryHandler,
  GetBaseQueryHandler,
  GetDashboardsQueryHandler,
  GetDashboardByIdQueryHandler,
  GetTemplatesQueryHandler,
  GetBasesQueryHandler,
]

export class Registry {
  async register(isLocal: boolean, isPlayground: boolean): Promise<DataService> {
    const childContainer = container.createChildContainer()

    childContainer.register(DB_PROVIDER, { useValue: "sqlite" })
    childContainer.register(TRPC_CLIENT, { useValue: trpc })
    await registerDataService(childContainer, isLocal, isPlayground)

    const commandBus = childContainer.resolve(CommandBus)
    commandBus.register(commandHandlers, childContainer)

    const queryBus = childContainer.resolve(QueryBus)
    queryBus.register(queryHandlers, childContainer)

    // TODO: move to other file
    const context = childContainer.resolve<IContext>(CONTEXT_TOKEN)
    const spaceMemberService = childContainer.resolve<ISpaceMemberService>(SPACE_MEMBER_SERVICE)
    await spaceMemberService.createMember(context.mustGetCurrentUserId(), context.mustGetCurrentSpaceId(), "admin")

    return childContainer.resolve(DataService)
  }
}
