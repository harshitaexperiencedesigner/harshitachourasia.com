export default function Plus({ small = false }: { small?: boolean }) {
    return <span className={"plus" + (small ? " sm" : "")} aria-hidden="true" />
}

export function PlusColumn() {
    return (
        <div className="col" aria-hidden="true">
            <Plus />
            <Plus />
        </div>
    )
}
