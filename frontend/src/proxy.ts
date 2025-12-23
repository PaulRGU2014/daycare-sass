import { NextResponse, type NextRequest } from "next/server";

const [AUTH_USER, AUTH_PASS] = (process.env.HTTP_BASIC_AUTH || ":").split(":");

export default function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const response = NextResponse.next();
  response.headers.set("x-pathname", pathname);

  // Skip authentication if HTTP_BASIC_AUTH is not set
  if (!process.env.HTTP_BASIC_AUTH) {
    return response;
  }

  // HTTP Basic Auth Challenge
  const authHeader = request.headers.get("authorization") || request.headers.get("Authorization");
  if (!authHeader) {
    return new NextResponse("Authentication required", {
      status: 401,
      headers: { "WWW-Authenticate": "Basic" },
    });
  }

  const [user, pass] = Buffer.from(authHeader.split(" ")[1], "base64").toString().split(":");
  if (user === AUTH_USER && pass === AUTH_PASS) {
    return response;
  }

  return new NextResponse("Authentication required", {
    status: 401,
    headers: { "WWW-Authenticate": "Basic" },
  });
}

export const config = {
  matcher: "/:path*",
};
