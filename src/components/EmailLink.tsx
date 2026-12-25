// Opens Gmail's full-page composer, the only view that prefills the recipient.
function EmailLink({ email, className }: { email: string; className?: string }) {
  return (
    <a
      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {email}
    </a>
  );
}

export default EmailLink;
