import * as _ from 'lodash';
import { findDeep, eachDeep } from 'deepdash/standalone';
import { Kielet } from '@shared/stores/kieli';
import { VNode } from 'vue';

export function domAttrsGetter(...fields: string[]) {
  return (dom: any) => _.reduce(fields, (acc: any, field: string) => {
    return ({
      ...acc,
      [field]: dom.getAttribute(field),
    });
  }, {});
}

export function mapNodeAttrs(...fields: string[]) {
  return _.reduce(fields, (acc: any, field: string) => ({
    ...acc,
    [field]: {
      get() {
        return (this as any).node.attrs[field];
      },
      set(value: any) {
        (this as any).updateAttrs({
          [field]: value,
        });
      },
    },
  }), {});
}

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

/**
 * fixataan vanhoja tekstikappaleita, joissa kuva on paragraphien sisällä <p><img/></p> ja uuden kälin editorissa kuvaa ei siksi näytetä
 */
export function fixTipTapContent(html) {
  const container = document.createElement('div');
  container.innerHTML = html;

  let el;
  // Move all images out of paragraphs.
  while ((el = container.querySelector('p > img'))) {
    if (!el.parentNode) {
      break;
    }
    unwrap(el.parentNode);
  }
  return container.innerHTML;
}

export function hasHtmlContent(html?: string | null) {
  const container = document.createElement('div');
  container.innerHTML = html || '';
  return !!container.textContent?.trim() || !!container.querySelector('img, table');
}

/**
 * Move all chldren out of an element, and remove the element.
 */
function unwrap(el) {
  const parent = el.parentNode;
  if (!parent) {
    return;
  }
  // Move all children to the parent element.
  while (el.firstChild) parent.insertBefore(el.firstChild, el);
  parent.removeChild(el);
}

export function flattenTree(item, childFunction) {
  return _.flatMap(_.get(item, childFunction), item => [item, ...flattenTree(item, childFunction)]);
};

export function nimiSearchIdentity(obj: any) {
  return _.toLower(Kielet.kaanna(obj.nimi));
}
