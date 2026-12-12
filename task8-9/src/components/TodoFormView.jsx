export default function TodoFormView({ text, setText, error, submit, completed, setCompleted }) {
  return (
    <>
      <form onSubmit={submit} noValidate>
        <label htmlFor="task-input">Новая задача</label>
        <input
          id="task-input"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Что нужно сделать?"
          maxLength={500}
          aria-invalid={Boolean(error)}
          aria-describedby="form-error"
        />
        <label>
          Состояние
          <select
            aria-label="Состояние новой задачи"
            value={String(completed)}
            onChange={(event) => setCompleted(event.target.value === 'true')}
          >
            <option value="false">Активная</option>
            <option value="true">Выполненная</option>
          </select>
        </label>
        <button>Добавить</button>
      </form>
      <p id="form-error" role="alert" className="error">
        {error}
      </p>
    </>
  );
}
