type Props = {
  contenu: string;
  datePublication?: string;
};

export default function Comment({ contenu, datePublication }: Props) {
  return (
    <div className="d-flex mb-4" data-cy="comment">
      <div className="flex-shrink-0">
        <i className="bi bi-person-square fs-1 text-dark"></i>
      </div>
      <div className="flex-grow-1 ms-3">
        <p className="mb-0 small" data-cy="comment-contenu">
          {contenu}
        </p>
        {datePublication && (
          <small className="text-muted">{datePublication}</small>
        )}
      </div>
    </div>
  );
}
