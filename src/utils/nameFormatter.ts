/**
 * Lista de palavras que não devem ser capitalizadas (exceto quando são a primeira palavra)
 * Preposições e artigos comuns em português
 */
const LOWERCASE_WORDS = new Set([
  'de', 'da', 'do', 'das', 'dos',
  'e', 'em', 'na', 'no', 'nas', 'nos',
  'a', 'o', 'as', 'os',
  'para', 'por', 'com', 'sem',
  'sob', 'sobre', 'entre', 'contra',
  'desde', 'até', 'durante', 'mediante',
  'perante', 'segundo', 'conforme',
  'vice', 'ex', 'santa', 'santo', 'são'
])

/**
 * Capitaliza um nome completo corretamente
 * Converte "FuLaNo dE TaL" para "Fulano de Tal"
 * Não capitaliza preposições e artigos (exceto quando são a primeira palavra)
 * Preserva espaços durante a digitação
 * 
 * @param name - Nome a ser capitalizado
 * @returns Nome capitalizado corretamente
 */
export function capitalizeName(name: string): string {
  if (!name || name.length === 0) {
    return name
  }

  // Preserva espaços no início e fim durante a digitação
  const leadingSpaces = name.match(/^\s*/)?.[0] || ''
  const trailingSpaces = name.match(/\s*$/)?.[0] || ''
  
  // Processa apenas o conteúdo sem espaços iniciais/finais
  const content = name.trim()
  if (content.length === 0) {
    return name // Retorna o valor original se só tiver espaços
  }

  // Divide em palavras, mas preserva espaços duplos como um único espaço
  const words = content.split(/\s+/).filter((word) => word.length > 0)

  if (words.length === 0) {
    return name
  }

  // Capitaliza cada palavra: primeira letra maiúscula, resto minúscula
  const capitalizedWords = words.map((word, index) => {
    if (word.length === 0) return word
    
    // Converte toda a palavra para minúscula primeiro
    const lowerWord = word.toLowerCase()
    
    // Se não for a primeira palavra e estiver na lista de palavras minúsculas, mantém minúscula
    if (index > 0 && LOWERCASE_WORDS.has(lowerWord)) {
      return lowerWord
    }
    
    // Capitaliza a primeira letra
    return lowerWord.charAt(0).toUpperCase() + lowerWord.slice(1)
  })

  // Junta as palavras com um espaço
  const result = capitalizedWords.join(' ')
  
  // Restaura espaços iniciais e finais
  return leadingSpaces + result + trailingSpaces
}

