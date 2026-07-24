import { Body, Controller, Get, Post } from '@nestjs/common';
import { QuestionService } from './question.service';
import { CreateQuestionDto } from './create-question.dto';

@Controller('question')
export class QuestionController {
  constructor(private questionService: QuestionService) {}

  @Post()
  create(@Body() dto: CreateQuestionDto) {
    return this.questionService.create(dto);
  }

  @Get()
  getQuestions() {
    return this.questionService.getQuestions();
  }

  @Get('with-answers')
  getQuestionWithAnswer() {
    return this.questionService.getQuestionWithAnswers();
  }
}
