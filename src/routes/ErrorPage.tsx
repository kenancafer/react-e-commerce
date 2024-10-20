import { useRouteError } from "react-router-dom";
type RouteError = {
  statusText?: string;
  message?: string;
};
export default function ErrorPage() {
  const error = useRouteError() as RouteError;
  console.error(error);

  return (
    <div id="error-page" style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Üzgünüz!</h1>
      <p>Beklenmedik bir hata oluştu.</p>
      <p>
        <i>
          {error?.statusText ||
            error?.message ||
            "Bilinmeyen bir hata meydana geldi."}
        </i>
      </p>
    </div>
  );
}
