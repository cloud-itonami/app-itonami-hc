import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runLabourLawCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkTimestamp: {
      displayName: 'CheckTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    regulationCode: {
      displayName: 'RegulationCode';
      multiplicity: false;
      nullable: true;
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
    violationsCount: {
      displayName: 'ViolationsCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Executes a Japanese labour-law compliance check against a shift booking or micro-task.
   */
  export interface Params {
    readonly checkTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant: ActionParam.PrimitiveType<'boolean'>;

    readonly regulationCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly violationsCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a Japanese labour-law compliance check against a shift booking or micro-task.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runLabourLawCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runLabourLawCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a Japanese labour-law compliance check against a shift booking or micro-task.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} checkTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isCompliant
 * @param {ActionParam.PrimitiveType<"string">} [regulationCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} violationsCount
 */
export interface runLabourLawCheck extends ActionDefinition<runLabourLawCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runLabourLawCheck';
    description: 'Executes a Japanese labour-law compliance check against a shift booking or micro-task.';
    displayName: 'Run Labour Law Check';
    modifiedEntities: {
      LabourLawCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: runLabourLawCheck.ParamsDefinition;
    rid: 'ri.action.run-labour-law-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-labour-law-check';

    signatures: runLabourLawCheck.Signatures;
  };
  apiName: 'runLabourLawCheck';
  type: 'action';
  unsanitizedApiName: 'run-labour-law-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const runLabourLawCheck: runLabourLawCheck = {
  apiName: 'runLabourLawCheck',
  type: 'action',
  unsanitizedApiName: 'run-labour-law-check',
  osdkMetadata: $osdkMetadata,
};
