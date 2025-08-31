import './index.css'

const TabItem = props => {
  const {tabDetails, updateTab, isActive} = props
  const {tabId, displayText} = tabDetails

  const onClickTab = () => {
    updateTab(tabId)
  }

  return (
    <li className="tab-list-item">
      <button
        type="button"
        className={isActive ? 'tab-item active' : 'tab-item'}
        onClick={onClickTab}
      >
        {displayText}
      </button>
    </li>
  )
}

export default TabItem
