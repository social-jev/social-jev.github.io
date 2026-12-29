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
    description: "Submit a passage and one or more queries, each with its own candidate answers. SocialJev returns a probability distribution over the answers for each query.",
  },
  {
    label: "Evaluate",
    description: "Evaluate classification performance on annotated datasets using built-in or custom metrics.",
    code: setup + `
from social_jev.metrics import accuracy, brier_loss

examples = [
    {"state": "We should add more bus routes.", "label": 0},
    {"state": "The city should cancel the plan.", "label": 1},
]
evaluation = model.evaluate(
    queries=query, data=examples, metrics=[accuracy, brier_loss]
)
print(evaluation.scores)`,
  },
  {
    label: "Compute",
    description: "Run inference, evaluation, query optimization and training on rented GPUs through Modal, Vast.ai or Hugging Face Jobs.",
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
    try:
        return model.query(request)[0][0].choice
    finally:
        model.stop()


if __name__ == "__main__":
    print(classify())`,
  },
  {
    label: "Optimize",
    description: "Automatically refine the wording of classification queries and candidate answers using annotated examples.",
    code: setup + `
trainset = [
    {"state": "We need more bus routes.", "label": 0},
    {"state": "Cancel the bus expansion.", "label": 1},
]
valset = [
    {"state": "Extra buses would help commuters.", "label": 0},
    {"state": "More buses would waste money.", "label": 1},
]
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
    description: "Fine-tune the decision head or the entire model on task-specific training data.",
    code: `from pathlib import Path

from social_jev import SocialJev
from social_jev.training import TrainConfig

# train_samples and val_samples contain labelled Sample objects.
SocialJev.train(
    model="social-jev/social-jev-0.6B-preview",
    trainset=lambda: iter(train_samples),
    valset=lambda: iter(val_samples),
    config=TrainConfig(
        steps=100, backbone_lr=1e-5, head_lr=1e-3,
    ),
    final_save_to=Path("fine-tuned-socialjev"),
)`,
  },
];
