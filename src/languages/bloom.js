// Bloom, the language by Oxy (.bloom): https://github.com/OxyHQ/Bloom/blob/main/docs/bloom-lang-spec.mdx
// Ported from prism-bloom (https://github.com/OxyHQ/Bloom/tree/main/packages/prism-bloom).

/** @type {import('../types.d.ts').LanguageProto<'bloom'>} */
export default {
	id: 'bloom',
	grammar: {
		'comment': [
			{
				'pattern': /\/\*(?:[^*/]|\*(?!\/)|\/(?!\*)|\/\*(?:[^*/]|\*(?!\/)|\/(?!\*))*\*\/)*\*\//,
				'greedy': true,
			},
			{
				'pattern': /\/\/.*/,
				'greedy': true,
			},
		],
		'string-literal': [
			{
				'pattern': /"""[\s\S]*?"""/,
				'greedy': true,
				'inside': {
					'interpolation': {
						'pattern': /\\\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)|\$\{(?:[^{}]|\{[^{}]*\})*\}/,
						'inside': {
							'interpolation-punctuation': {
								'pattern': /^\\\(|^\$\{|[)}]$/,
								'alias': 'punctuation',
							},
							$rest: 'bloom',
						},
					},
					'escape': {
						'pattern': /\\(?:[nt"\\$]|u\{[0-9A-Fa-f]{1,6}\})/,
						'alias': 'entity',
					},
					'string': /[\s\S]+/,
				},
			},
			{
				'pattern': /"(?:\\(?:\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)|[\s\S])|\$\{(?:[^{}"]|\{[^{}]*\})*\}|[^\\"\r\n])*"/,
				'greedy': true,
				'inside': {
					'interpolation': {
						'pattern': /\\\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)|\$\{(?:[^{}]|\{[^{}]*\})*\}/,
						'inside': {
							'interpolation-punctuation': {
								'pattern': /^\\\(|^\$\{|[)}]$/,
								'alias': 'punctuation',
							},
							$rest: 'bloom',
						},
					},
					'escape': {
						'pattern': /\\(?:[nt"\\$]|u\{[0-9A-Fa-f]{1,6}\})/,
						'alias': 'entity',
					},
					'string': /[\s\S]+/,
				},
			},
		],
		'implicit-member': {
			'pattern': /((?:[=(,:?[!]|=>|&&|\|\||\b(?:return|case|catch|throw|in|let|var))\s*)\.[a-z_]\w*/,
			'lookbehind': true,
			'alias': 'constant',
		},
		'attribute': {
			'pattern': /@[A-Za-z_]\w*/,
			'alias': 'atrule',
		},
		'macro': {
			'pattern': /#[A-Za-z_]\w*/,
			'alias': 'property',
		},
		'key-path': {
			'pattern': /\\(?:[A-Z]\w*)?\.[A-Za-z_]\w*/,
			'alias': 'property',
		},
		'class-name': {
			'pattern': /(\b(?:struct|enum|class|actor|protocol|extension|type|view|screen|layout|import)\s+)[A-Z]\w*(?:\.[A-Za-z_]\w*)*/,
			'lookbehind': true,
		},
		'function-definition': {
			'pattern': /(\b(?:fn|func)\s+)(?:[A-Za-z_]\w*|[-+*/%=<>!&|]+)/,
			'lookbehind': true,
			'alias': 'function',
		},
		'argument-label': {
			'pattern': /(^|[^.\w$])(?!default\b)[a-z_]\w*(?=:(?!:))/,
			'lookbehind': true,
		},
		'keyword': [
			/\b(?:try|as)[?!]/,
			/\b(?:public|internal|private|fileprivate)\(set\)/,
			{
				'pattern': /^([ \t]*)(?:test(?=\s*\()|effect(?=\s*[({])|equal(?=\s*\(\s*[a-z_]\w*\s*,\s*[a-z_]\w*\s*\)\s*\{))/m,
				'lookbehind': true,
			},
			/\b(?:open|actor)(?=\s+(?:public|private|static|final|class|actor|func|var|let|init|[A-Z]\w*)\b)/,
			/\b(?:get|set)\b(?=\s*(?:set\s*)?\})/,
			/\bextern\s+(?:module|native)\b/,
			/\b(?:any|as|async|await|body|break|case|catch|class|continue|default|defer|do|else|enum|extension|extern|fallthrough|fileprivate|final|fn|for|from|func|guard|if|import|in|init|internal|is|layout|let|match|mutating|nonisolated|private|protocol|pub|public|repeat|rethrows|return|screen|some|static|struct|switch|task|throw|throws|try|type|var|view|where|while)\b/,
		],
		'boolean': /\b(?:true|false)\b/,
		'nil': {
			'pattern': /\bnone\b/,
			'alias': 'constant',
		},
		'self-keyword': {
			'pattern': /\b(?:self|Self)\b/,
			'alias': 'keyword',
		},
		'short-argument': {
			'pattern': /\$\d+\b/,
			'alias': 'variable',
		},
		'binding': {
			'pattern': /\$[A-Za-z_]\w*/,
			'alias': 'variable',
		},
		'number': /\b(?:0x[0-9A-Fa-f](?:_?[0-9A-Fa-f])*|[0-9](?:_?[0-9])*(?:\.[0-9](?:_?[0-9])*)?(?:[eE][+-]?[0-9]+)?)\b/,
		'class-name-reference': {
			'pattern': /\b[A-Z]\w*/,
			'alias': 'class-name',
		},
		'function': /\b[a-z_]\w*(?=\s*\()/,
		'operator': /=>|->|\.\.<|\.\.\.|\.\.|\?\?|[!=<>]=|&&|\|\||[-+*/%]=?|[!?&|<>=\\]/,
		'punctuation': /[{}[\]();,.:]/,
	},
};
