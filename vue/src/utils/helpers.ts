import * as _ from 'lodash';
import { findDeep, eachDeep } from 'deepdash/standalone';
import { Kielet } from '@shared/stores/kieli';

export function deepFind(filterObject: object | string, searchObject: any) : any {
  if (typeof filterObject === 'string') {
    return _.get(searchObject, filterObject);
  }

  const filterKey = _.keys(filterObject)[0];
  const filterValue = _.values(filterObject)[0];
  const isNestedPath = _.includes(filterKey, '.');

  return _.get(findDeep(searchObject, (value, key) => {
    if (isNestedPath) {
      return _.isObject(value) && _.get(value, filterKey) === filterValue;
    }
    return filterKey === key && filterValue === value;
  }, isNestedPath ? { leavesOnly: false } : undefined), isNestedPath ? 'value' : 'parent');
}

export function deepFilter(filterObject: object | string, searchObject: any) : any {
  let objects : any[] = [];
  eachDeep(searchObject, object => {
    if (_.includes(_.keys(object), _.keys(filterObject)[0]) && _.get(object, _.keys(filterObject)[0]) === _.values(filterObject)[0]) {
      objects = [
        ...objects,
        object,
      ];
    }
  });
  return objects;
}

export function flattenTree(item, childFunction) {
  return _.flatMap(_.get(item, childFunction), item => [item, ...flattenTree(item, childFunction)]);
}

export function nimiSearchIdentity(obj: any) {
  return _.toLower(Kielet.kaanna(obj.nimi));
}

export function hasHtmlContent(html?: string | null) {
  const container = document.createElement('div');
  container.innerHTML = html || '';
  return !!container.textContent?.trim() || !!container.querySelector('img, table');
}
