# Project Organization & Structure

## Directory Structure
```
.
├── .kiro/
│   └── steering/           # AI behavior guidance files
│       ├── product.md      # Product overview and features
│       ├── tech.md         # Technology stack and guidelines
│       └── structure.md    # This file - project organization
└── [context files]        # Cultural knowledge base files
```

## File Organization Principles

### Steering Files (.kiro/steering/)
- **product.md**: Product definition, features, and target users
- **tech.md**: Technology stack, development commands, and cultural guidelines
- **structure.md**: Project organization and architectural patterns

### Context Files (Root Level)
- Cultural knowledge files containing local Chennai data
- Structured as markdown for easy maintenance and updates
- Include geographic, cultural, and linguistic information

## Architectural Patterns

### Knowledge-Driven Architecture
- **Context-First Design**: All responses driven by local cultural context
- **Layered Knowledge**: Geographic → Cultural → Linguistic mapping
- **Seasonal Awareness**: Time-sensitive recommendations and cultural events

### Data Organization
- **Geographic Mapping**: Location-specific food recommendations
- **Cultural Context**: Social habits and eating patterns
- **Linguistic Patterns**: Local slang and expression mapping
- **Temporal Context**: Seasonal and festive food traditions

## Naming Conventions
- Use descriptive names for context files
- Maintain consistency in cultural terminology
- Follow Chennai-specific geographic references
- Keep file structure flat for easy navigation

## Maintenance Guidelines
- Update seasonal information regularly
- Verify local slang and cultural references
- Maintain geographic accuracy for recommendations
- Test responses with authentic Chennai terminology