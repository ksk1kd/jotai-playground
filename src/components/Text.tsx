import { atom, useAtom } from 'jotai'

const textAtom = atom('Tom')

export const Text = () => {
  const [text, setText] = useAtom(textAtom)

  return (
    <section>
      <h1>Text</h1>
      <div>
        <input
          type="text"
          onChange={(e) => setText(e.target.value)}
          value={text}
        />
      </div>
      <div>text: {text}</div>
    </section>
  )
}
