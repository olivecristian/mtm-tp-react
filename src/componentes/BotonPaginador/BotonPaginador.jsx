import styled from 'styled-components'

const BotonPaginador = styled.button`
  padding: 12px 18px;
  border: 1px solid #466653;
  border-radius: 8px;
  background-color: #466653;
  color: white;
  font: inherit;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background-color: #385342;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid #466653;
    outline-offset: 3px;
  }

  @media (max-width: 600px) {
    padding: 10px 14px;
  }
`

export default BotonPaginador
