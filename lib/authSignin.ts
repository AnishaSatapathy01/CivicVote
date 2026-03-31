import { commonApi } from "@/utils/commonApi";
import Cookies from "js-cookie";
export interface SignInPayload {
  email: string;
  password: string;
}

export interface SignInResponse {
  access_token: string;
  token_type: string;
}

export async function signInUser(payload: SignInPayload): Promise<SignInResponse> {
  const res = await commonApi({
    url: '/auth/login',
    method: 'POST',
    body: {
      email: payload.email,
      password: payload.password,
    },
  });
  Cookies.set('token', res.access_token, {
    expires: 1,   // days
    secure: true,
    sameSite: 'lax',
  });

  if (res.refresh_token) {
    Cookies.set('refreshtoken', res.refresh_token, {
      expires: 7,
      secure: false,
      sameSite: 'lax',
    });
  }
  console.log(res);
  return res;

}