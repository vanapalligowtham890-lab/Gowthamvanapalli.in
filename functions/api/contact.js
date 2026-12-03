import {handleInquiry} from '../../cloudflare/inquiry.js';

export async function onRequest(context) {
  return handleInquiry(context, 'contact');
}
