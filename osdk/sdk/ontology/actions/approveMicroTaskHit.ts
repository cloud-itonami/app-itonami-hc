import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveMicroTaskHit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    postedAt: {
      displayName: 'PostedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rewardAmountYen: {
      displayName: 'RewardAmountYen';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    taskTitle: {
      displayName: 'TaskTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Approves a completed micro-task HIT and releases the reward to the provider.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly postedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly rewardAmountYen: ActionParam.PrimitiveType<'double'>;

    readonly taskTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a completed micro-task HIT and releases the reward to the provider.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveMicroTaskHit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveMicroTaskHit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves a completed micro-task HIT and releases the reward to the provider.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} postedAt
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} rewardAmountYen
 * @param {ActionParam.PrimitiveType<"string">} taskTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveMicroTaskHit extends ActionDefinition<approveMicroTaskHit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveMicroTaskHit';
    description: 'Approves a completed micro-task HIT and releases the reward to the provider.';
    displayName: 'Approve Micro-Task HIT';
    modifiedEntities: {
      MicroTaskHit: {
        created: true;
        modified: false;
      };
    };
    parameters: approveMicroTaskHit.ParamsDefinition;
    rid: 'ri.action.approve-micro-task-hit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-micro-task-hit';

    signatures: approveMicroTaskHit.Signatures;
  };
  apiName: 'approveMicroTaskHit';
  type: 'action';
  unsanitizedApiName: 'approve-micro-task-hit';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveMicroTaskHit: approveMicroTaskHit = {
  apiName: 'approveMicroTaskHit',
  type: 'action',
  unsanitizedApiName: 'approve-micro-task-hit',
  osdkMetadata: $osdkMetadata,
};
