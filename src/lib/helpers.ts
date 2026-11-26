import type { Helpers, Lang } from './guide-types';
import * as M from './engine/diritti';
import { formatMoney, formatNumber, displayDate } from './format';
import { route, type Locale } from '../i18n/routes';
import { LANG_TAGS } from '../data/site-config';
export function helpers(lang: Lang): Helpers {
  return { lang, P: M.P, M,
    a: (id, text) => `<a href="${route(id, lang as Locale)}">${text}</a>`,
    eur: (n, d = 0) => formatMoney(n, d, lang), num: (n, d = 0) => formatNumber(n, d, lang),
    date: (iso) => displayDate(iso, LANG_TAGS[lang]) };
}
