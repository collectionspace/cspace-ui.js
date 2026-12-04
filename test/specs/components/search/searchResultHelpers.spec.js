import Immutable from 'immutable';
import { getPrimaryColumnName, getSort } from '../../../../src/components/search/searchResultHelpers';

const { expect } = chai;

describe('searchResultHelpers', () => {
  const config = {
    recordTypes: {
      collectionobject: {
        sort: {
          defaultSortBy: 'updatedAt',
          defaultSortDirection: 'desc',
        },
      },
      person: {
        columns: {
          default: {
            defaultSortBy: 'termDisplayName',
            defaultSortDirection: 'asc',
          },
        },
      },
    },
  };

  it('should return the sort from a search descriptor', () => {
    const searchDescriptor = Immutable.fromJS({
      recordType: 'collectionobject',
      searchQuery: {
        sort: 'objectNumber desc',
      },
    });

    const { sortBy, sortDir } = getSort(config, searchDescriptor);
    expect(sortBy).to.equal('objectNumber');
    expect(sortDir).to.equal('desc');
  });

  it('should return ascending when only the sort by is declared', () => {
    const searchDescriptor = Immutable.fromJS({
      recordType: 'collectionobject',
      searchQuery: {
        sort: 'objectNumber',
      },
    });

    const { sortBy, sortDir } = getSort(config, searchDescriptor);
    expect(sortBy).to.equal('objectNumber');
    expect(sortDir).to.equal('asc');
  });

  it('should use the sort config for default sort options', () => {
    const searchDescriptor = Immutable.fromJS({
      recordType: 'collectionobject',
      searchQuery: {},
    });

    const { sortBy, sortDir } = getSort(config, searchDescriptor);
    expect(sortBy).to.equal('updatedAt');
    expect(sortDir).to.equal('desc');
  });

  it('should fallback to the column config for default sort options', () => {
    const searchDescriptor = Immutable.fromJS({
      recordType: 'person',
      searchQuery: {},
    });

    const { sortBy, sortDir } = getSort(config, searchDescriptor);
    expect(sortBy).to.equal('termDisplayName');
    expect(sortDir).to.equal('asc');
  });

  it('should return default values when the sort config does not exist for a record', () => {
    const searchDescriptor = Immutable.fromJS({
      recordType: 'other',
      searchQuery: {},
    });

    const { sortBy, sortDir } = getSort(config, searchDescriptor);
    expect(sortBy).to.equal('updatedAt');
    expect(sortDir).to.equal('desc');
  });

  describe('getPrimaryColumnName', () => {
    it('should return the linkable column, regardless of its order', () => {
      const columnConfig = {
        blobCsid: { order: 10 },
        title: { order: 20 },
        identificationNumber: { order: 30, linkable: true },
      };

      expect(getPrimaryColumnName(columnConfig)).to.equal('identificationNumber');
    });

    it('should return the first column by order when no column is linkable', () => {
      const columnConfig = {
        updatedAt: { order: 40 },
        title: { order: 20 },
        objectNumber: { order: 10 },
      };

      expect(getPrimaryColumnName(columnConfig)).to.equal('objectNumber');
    });

    it('should ignore disabled columns', () => {
      const columnConfig = {
        identificationNumber: { order: 10, linkable: true, disabled: true },
        title: { order: 20 },
      };

      expect(getPrimaryColumnName(columnConfig)).to.equal('title');
    });

    it('should ignore the workflow state and thumbnail columns when falling back to the first column', () => {
      const columnConfig = {
        workflowState: { order: 5 },
        blobCsid: { order: 10 },
        identificationNumber: { order: 20, disabled: true },
        page: { order: 30 },
      };

      expect(getPrimaryColumnName(columnConfig)).to.equal('page');
    });

    it('should return undefined when there are no usable columns', () => {
      expect(getPrimaryColumnName({})).to.equal(undefined);
      expect(getPrimaryColumnName({ blobCsid: { order: 10 } })).to.equal(undefined);
    });
  });
});
