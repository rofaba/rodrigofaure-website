// Mejora del formulario de contacto sobre Web3Forms.
// Sin JS, el <form> hace POST nativo a Web3Forms (degradación correcta).
// Con JS, interceptamos para enviar por AJAX y mostrar estado sin recargar.
export function initContactForm() {
  const form = document.querySelector<HTMLFormElement>("[data-contact-form]");
  if (!form) return;

  const status = form.querySelector<HTMLElement>("[data-form-status]");
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  if (!submit) return;

  const setStatus = (kind: "ok" | "err" | "", msg: string) => {
    if (!status) return;
    status.textContent = msg;
    status.dataset.kind = kind;
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Honeypot: si un bot marca el campo oculto, abortamos en silencio.
    const honey = form.querySelector<HTMLInputElement>('[name="botcheck"]');
    if (honey?.checked) return;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const original = submit.innerHTML;
    submit.disabled = true;
    submit.setAttribute("aria-busy", "true");
    submit.textContent = "Enviando…";
    setStatus("", "");

    try {
      const res = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const json = await res.json().catch(() => ({ success: false }));

      if (res.ok && json.success) {
        form.reset();
        setStatus(
          "ok",
          "Gracias. He recibido tu mensaje y te responderé pronto.",
        );
      } else {
        setStatus(
          "err",
          "No se pudo enviar. Escríbeme directamente a rodrigofaure@gmail.com.",
        );
      }
    } catch {
      setStatus(
        "err",
        "Problema de conexión. Escríbeme a rodrigofaure@gmail.com.",
      );
    } finally {
      submit.disabled = false;
      submit.removeAttribute("aria-busy");
      submit.innerHTML = original;
    }
  });
}
