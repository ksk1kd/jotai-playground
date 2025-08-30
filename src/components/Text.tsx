import { atom, useAtom } from 'jotai'

const textAtom = atom('Tom')
const upperCaseAtom = atom((get) => get(textAtom).toUpperCase())

export const Text = () => {
  const [text, setText] = useAtom(textAtom)
  const [upperCase] = useAtom(upperCaseAtom)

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
      <div>upperCase: {upperCase}</div>
    </section>
  )
}
