const setup = `from social_jev import Query, SocialJev

model = SocialJev.from_pretrained(
    "social-jev/social-jev-0.6B-preview"
)
query = Query(
    text="Does the author support expanding bus service?",
    options=["Supports", "Opposes"],
)
`;

export const usageExamples = [
  {
    label: "Inference",
    description: "A typed request specifies the state, query, and candidate answers. Each query returns a QueryResult with the selected answer and its candidate probabilities.",
  },
  {
    label: "Evaluate",
    description: "Compare SocialJev’s predictions with your human labels to see how well it works on your task.",
    code: setup + `
examples = [
    {"state": "We should add more bus routes.", "label": 0},
    {"state": "The city should cancel the plan.", "label": 1},
]
evaluation = model.evaluate(queries=query, data=examples)
print(evaluation.scores["accuracy"])`,
  },
  {
    label: "Compute",
    description: "Run SocialJev inference on a rented GPU with Modal.",
    code: `from social_jev import Query, Request, SocialJev
from social_jev.integrations import Modal

@Modal()
def classify():
    model = SocialJev.from_pretrained(
        "social-jev/social-jev-0.6B-preview", backend="vllm"
    )
    request = Request(
        state="The council expanded the bus network.",
        queries=[Query(
            text="Which policy area does this concern?",
            options=["Transport", "Education", "Healthcare"],
        )],
    )
    return model.query(request)[0][0].choice


if __name__ == "__main__":
    print(classify())`,
  },
  {
    label: "Optimize",
    description: "Use labelled examples to find better wording for your query and answer options.",
    code: `# Reuse the Query from Evaluate.
# trainset and valset contain labelled rows like examples.
from social_jev import SocialJev

model = SocialJev.from_pretrained(
    "social-jev/social-jev-0.6B-preview"
)
optimization = model.optimize(
    query=query,
    trainset=trainset,
    valset=valset,
    max_metric_calls=50,
    scheduler=None,
)
print(optimization.query)`,
  },
  {
    label: "Train",
    description: "Fine-tune a SocialJev checkpoint on your labelled requests.",
    code: `from pathlib import Path

from social_jev import SocialJev
from social_jev.training import TrainConfig

# train_samples and val_samples contain labelled Sample objects.
SocialJev.train(
    repo="social-jev/social-jev-0.6B-preview",
    trainset=lambda: iter(train_samples),
    valset=lambda: iter(val_samples),
    config=TrainConfig(steps=100),
    final_save_to=Path("fine-tuned-socialjev"),
)`,
  },
];
